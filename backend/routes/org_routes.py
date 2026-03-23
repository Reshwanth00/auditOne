from controllers.org_controller import OrgController

def register_org_routes(api):
    api.add_resource(OrgController, "/orgs", "/orgs/<string:org_id>")