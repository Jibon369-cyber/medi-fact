import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";




export const ac = createAccessControl(defaultStatements);

export const roles = {
    admin: ac.newRole(adminAc.statements),
    doctor: ac.newRole({user: [], session: []}),
    patient: ac.newRole({user: [], session: []}),
}

export type Role = keyof typeof roles;