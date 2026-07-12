import users from '../data/users.json';

export class TestData {

    static getUserByRole(role: string) {
        const user = users.users.find(u => u.role === role);

        if (!user) {
            throw new Error(`User with role '${role}' not found.`);
        }

        return user;
    }
}