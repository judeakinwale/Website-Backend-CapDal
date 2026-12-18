import type { Request, Response, NextFunction } from "express";
import { BaseUser } from "../../../types/user";
// import { JWTPayload, jwtVerify, decodeJwt, SignJWT } from "jose";
const getJose = async () => import("jose");
// import type { JWTPayload } from "jose";
import ErrorResponse from "../../../utils/errorResponse";
import { Settings } from "../../../config/settings";
import { tryParse, tryStringify } from "../../../utils/json.utils";

class JWTService {
  constructor() {}

  getToken = (req: Request): string => {
    const bearerToken = req.headers.authorization;
    const isBearerToken = bearerToken?.startsWith("Bearer");
    const accessTokenInCookies = req.cookies?.access_token as string;

    if ((!bearerToken || !isBearerToken) && !accessTokenInCookies)
      throw new ErrorResponse(`[Auth] Invalid token provided`);

    const token = bearerToken?.split(" ")[1] || accessTokenInCookies;
    if (!token) throw new ErrorResponse(`[Auth] Not authorized`);

    return token;
  };

  // : Promise<BaseUser & JWTPayload>
  decodeToken = async (token: string) => {
    const { decodeJwt } = await getJose();
    return decodeJwt<BaseUser>(token);
  };

  getTokenUser = async (req: Request, verify?: boolean): Promise<BaseUser> => {
    const token = this.getToken(req);
    console.log({ token });

    const user = verify
      ? await this.verifyToken(token)
      : this.decodeToken(token);

    return user;
  };

  // ? exp is a unix timestamp in seconds
  generateToken = async (user: BaseUser): Promise<string> => {
    const { SignJWT } = await getJose();

    const secretKey = new TextEncoder().encode(Settings.JWT_SECRET);

    const cleanedUser = tryParse<BaseUser>(tryStringify(user));
    delete (cleanedUser as any).password;

    let jwtBuilder = new SignJWT({ ...cleanedUser }) // { ...user }
      .setProtectedHeader({ alg: Settings.JWT_ALGORITHM })
      .setIssuedAt()
      .setExpirationTime(Settings.JWT_EXPIRE);

    if (Settings.JWT_ISSUER)
      jwtBuilder = jwtBuilder.setIssuer(Settings.JWT_ISSUER);

    if (Settings.JWT_AUDIENCE)
      jwtBuilder = jwtBuilder.setAudience(Settings.JWT_AUDIENCE);

    const jwt = await jwtBuilder.sign(secretKey);

    return jwt;
  };

  // : Promise<BaseUser & JWTPayload>
  verifyToken = async (token: string) => {
    const { jwtVerify } = await getJose();
    // const decoded = jwt.verify(token, Settings.JWT_SECRET); // using jsonwebtoken

    const secretKey = new TextEncoder().encode(Settings.JWT_SECRET); // convert string to Uint8Array
    const decoded = await jwtVerify<BaseUser>(token, secretKey);

    return decoded.payload;
  };
}

export default JWTService;
