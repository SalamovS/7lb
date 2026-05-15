import jwt from "jsonwebtoken";

export default function(roles) {
    return function (req, res, next) {
        if (req.method === "OPTIONS") {
            next();
        }

        try {
            const token = req.headers.authorization.split(' ')[1];
            if (!token) {
                return res.status(403).json({ message: "Пользователь не авторизован" });
            }

        
            const { role: userRoles } = jwt.verify(token, process.env.secret_key);

            let hasRole = false;
        
            userRoles.forEach(role => {
                if (roles.includes(role)) {
                    hasRole = true;
                }
            });

            if (!hasRole) {
                return res.status(403).json({ message: "У вас нет доступа (нужна роль ADMIN)" });
            }

            next();
        } catch (e) {
            console.log(e);
            return res.status(403).json({ message: "Пользователь не авторизован" });
        }
    };
}