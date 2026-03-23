from controllers.app_controller import AppController

def register_app_routes(api):
    api.add_resource(AppController, "/apps", "/apps/<string:app_id>")