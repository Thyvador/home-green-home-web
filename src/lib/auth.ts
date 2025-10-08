import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.AUTH_TOKEN_SECRET as string;

interface JwtPayload {
    userId: string;
    email: string;
}

async function verifyToken(request: Request): Promise<string | null> {
    const authorizationHeader = request.headers.get('Authorization');
    console.log('Authorization Header:', authorizationHeader);

    if (!authorizationHeader) {
        return null;
    }

    const token = authorizationHeader.split(' ')[1];
    if (!token) {
        return null;
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
        return decoded.userId;
    } catch (error) {
        console.error('Token verification error:', error);
        return null;
    }
}

export { verifyToken };