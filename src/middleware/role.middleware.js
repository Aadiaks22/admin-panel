"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireSuperAdmin = void 0;
const requireSuperAdmin = (req, res, next) => {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'Super Admin') {
        return res.status(403).json({ message: 'Access denied. Super Admin required.' });
    }
    next();
};
exports.requireSuperAdmin = requireSuperAdmin;
