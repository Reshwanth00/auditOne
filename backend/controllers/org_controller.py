from flask_restful import Resource, reqparse
from services.org_service import OrgService

parser = reqparse.RequestParser()
parser.add_argument("name", required=True)

class OrgController(Resource):

    def get(self, org_id=None):

        # ✅ Get by ID
        if org_id:
            org = OrgService.get_org_by_id(org_id)

            if not org:
                return {"message": "Org not found"}, 404

            return org, 200

        # ✅ Get all
        return OrgService.get_orgs(), 200


    def post(self):
        data = parser.parse_args()
        return OrgService.create_org(data), 201