from controllers.component_controller import ComponentController

def register_component_routes(api):
    api.add_resource(ComponentController, "/components")