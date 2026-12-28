import os
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

load_dotenv()
db = SQLAlchemy()
jwt = JWTManager()

class Admin(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

class Project(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(140), nullable=False)
    category = db.Column(db.String(80), nullable=False)
    summary = db.Column(db.String(280), nullable=False)
    description = db.Column(db.Text, default='')
    image_url = db.Column(db.String(500), default='')
    featured = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    def as_dict(self):
        return {k: getattr(self, k) for k in ['id','title','category','summary','description','image_url','featured']} | {'created_at': self.created_at.isoformat()}

class Enquiry(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(180), nullable=False)
    service = db.Column(db.String(100), nullable=False)
    message = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(30), default='New', nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    def as_dict(self):
        return {k: getattr(self, k) for k in ['id','name','email','service','message','status']} | {'created_at': self.created_at.isoformat()}

def create_app():
    app = Flask(__name__)

    # Database configuration
    database_url = os.getenv(
        'DATABASE_URL',
        'sqlite:///acadex.db'
    )

    # Use Psycopg 3 for PostgreSQL
    if database_url.startswith('postgres://'):
        database_url = database_url.replace(
            'postgres://',
            'postgresql+psycopg://',
            1
        )
    elif database_url.startswith('postgresql://'):
        database_url = database_url.replace(
            'postgresql://',
            'postgresql+psycopg://',
            1
        )

    app.config.update(
        SECRET_KEY=os.getenv('SECRET_KEY'),
        JWT_SECRET_KEY=os.getenv('JWT_SECRET_KEY'),
        JWT_ACCESS_TOKEN_EXPIRES=timedelta(hours=8),
        SQLALCHEMY_DATABASE_URI=database_url,
        SQLALCHEMY_TRACK_MODIFICATIONS=False,
    )

    origins = [
        x.strip()
        for x in os.getenv(
            'FRONTEND_ORIGIN',
            'http://localhost:5173'
        ).split(',')
    ]

    CORS(
        app,
        resources={r'/api/*': {'origins': origins}},
        allow_headers=['Content-Type', 'Authorization']
    )

    db.init_app(app)
    jwt.init_app(app)

    # Keep the rest of your existing routes and code below unchanged.
    origins = [x.strip() for x in os.getenv('FRONTEND_ORIGIN', 'http://localhost:5173').split(',')]
    CORS(app, resources={r'/api/*': {'origins': origins}}, allow_headers=['Content-Type','Authorization'])
    db.init_app(app); jwt.init_app(app)

    @app.get('/api/health')
    def health(): return jsonify({'status':'ok','service':'Acadex Labs API'})

    @app.get('/api/projects')
    def public_projects():
        category = request.args.get('category')
        q = Project.query
        if category and category.lower() != 'all': q = q.filter(db.func.lower(Project.category) == category.lower())
        return jsonify([p.as_dict() for p in q.order_by(Project.created_at.desc()).all()])

    @app.post('/api/enquiries')
    def create_enquiry():
        d = request.get_json(silent=True) or {}
        vals = {k: str(d.get(k,'')).strip() for k in ['name','email','service','message']}
        if not all(vals.values()): return jsonify(error='Please complete all required fields.'), 400
        if len(vals['name']) > 100 or len(vals['email']) > 180 or len(vals['message']) > 5000: return jsonify(error='One or more fields are too long.'), 400
        if '@' not in vals['email'] or '.' not in vals['email'].rsplit('@',1)[-1]: return jsonify(error='Enter a valid email address.'), 400
        row = Enquiry(**vals); db.session.add(row); db.session.commit()
        return jsonify(message='Enquiry received.', id=row.id), 201

    @app.post('/api/admin/login')
    def login():
        d = request.get_json(silent=True) or {}
        user = Admin.query.filter_by(username=str(d.get('username',''))).first()
        if not user or not check_password_hash(user.password_hash, str(d.get('password',''))): return jsonify(error='Invalid username or password.'), 401
        return jsonify(access_token=create_access_token(identity=str(user.id)), username=user.username)

    @app.get('/api/admin/overview')
    @jwt_required()
    def overview():
        return jsonify(projects=Project.query.count(), enquiries=Enquiry.query.count(), new_enquiries=Enquiry.query.filter_by(status='New').count(), recent_enquiries=[x.as_dict() for x in Enquiry.query.order_by(Enquiry.created_at.desc()).limit(6)])

    @app.get('/api/admin/enquiries')
    @jwt_required()
    def enquiries(): return jsonify([x.as_dict() for x in Enquiry.query.order_by(Enquiry.created_at.desc()).all()])

    @app.patch('/api/admin/enquiries/<int:rid>')
    @jwt_required()
    def update_enquiry(rid):
        row = db.session.get(Enquiry, rid)
        if not row: return jsonify(error='Enquiry not found.'), 404
        status = (request.get_json(silent=True) or {}).get('status')
        if status not in ['New','In Progress','Completed']: return jsonify(error='Invalid status.'), 400
        row.status=status; db.session.commit(); return jsonify(row.as_dict())

    @app.delete('/api/admin/enquiries/<int:rid>')
    @jwt_required()
    def delete_enquiry(rid):
        row=db.session.get(Enquiry,rid)
        if not row: return jsonify(error='Enquiry not found.'),404
        db.session.delete(row); db.session.commit(); return jsonify(message='Deleted.')

    @app.post('/api/admin/projects')
    @jwt_required()
    def add_project():
        d=request.get_json(silent=True) or {}
        if not all(str(d.get(k,'')).strip() for k in ['title','category','summary']): return jsonify(error='Title, category and summary are required.'),400
        p=Project(title=str(d['title']).strip()[:140],category=str(d['category']).strip()[:80],summary=str(d['summary']).strip()[:280],description=str(d.get('description',''))[:5000],image_url=str(d.get('image_url',''))[:500],featured=bool(d.get('featured',False)))
        db.session.add(p); db.session.commit(); return jsonify(p.as_dict()),201

    @app.put('/api/admin/projects/<int:pid>')
    @jwt_required()
    def edit_project(pid):
        p=db.session.get(Project,pid)
        if not p: return jsonify(error='Project not found.'),404
        d=request.get_json(silent=True) or {}
        for key,limit in [('title',140),('category',80),('summary',280),('description',5000),('image_url',500)]:
            if key in d: setattr(p,key,str(d[key]).strip()[:limit])
        if 'featured' in d: p.featured=bool(d['featured'])
        db.session.commit(); return jsonify(p.as_dict())

    @app.delete('/api/admin/projects/<int:pid>')
    @jwt_required()
    def delete_project(pid):
        p=db.session.get(Project,pid)
        if not p: return jsonify(error='Project not found.'),404
        db.session.delete(p); db.session.commit(); return jsonify(message='Deleted.')

    with app.app_context():
        db.create_all()
        username=os.getenv('ADMIN_USERNAME'); password=os.getenv('ADMIN_PASSWORD')
        if username and password and not Admin.query.filter_by(username=username).first():
            db.session.add(Admin(username=username,password_hash=generate_password_hash(password))); db.session.commit()
    return app

app=create_app()
if __name__ == '__main__': app.run(host='0.0.0.0',port=int(os.getenv('PORT',5000)),debug=False)
