from flask import Flask
from flask_restful import Api
from flask_cors import CORS

from config import Config
from utils.db import mongo

from routes.org_routes import register_org_routes
from routes.app_routes import register_app_routes
from routes.workflow_routes import register_workflow_routes
from routes.component_routes import register_component_routes
from routes.workflow_template_routes import register_workflow_template_routes
from routes.workflow_routes import register_workflow_routes

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)
mongo.init_app(app)

api = Api(app)

# Register routes
register_org_routes(api)
register_app_routes(api)
register_workflow_routes(api)
register_workflow_template_routes(api)
register_component_routes(api)

if __name__ == "__main__":
    app.run(debug=True)