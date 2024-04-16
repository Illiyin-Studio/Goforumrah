////////////////////////////////////////////////////////////
// import type { NextApiRequest, NextApiResponse } from 'next'

// type Data = {
//   ip: string
// }

// export default function handler(
//   req: NextApiRequest,
//   res: NextApiResponse<Data>
// ) {
//   let ip = req.headers['x-real-ip'] as string;

//   // If x-real-ip is not present or is localhost, check x-forwarded-for
//   if (!ip || ip === '127.0.0.1' || ip === '::1') {
//     const forwardedFor = req.headers['x-forwarded-for'] as string;
//     if (forwardedFor) {
//       ip = forwardedFor.split(',')[0].trim(); // Extract the first IP address from x-forwarded-for
//     }
//   }

//   // If both x-real-ip and x-forwarded-for are not present or are localhost, use remote address
//   if (!ip || ip === '127.0.0.1' || ip === '::1') {
//     ip = req.connection.remoteAddress || ''; // Fallback to connection's remote address
//   }

//   // You may need additional validation or formatting for the IP address

//   res.status(200).json({ ip });
// }

////////////////////////////////////////////////////////////
// import { NextRequest, NextResponse } from "next/server";
// import { headers } from "next/headers";
// import { userAgent } from "next/server";

// /** @param {NextRequest} req */
// export async function GET(req : any) {
//   const { ua } = userAgent(req);

//   const headersList = headers();
//   const ip = headersList.get("x-forwarded-for");

//   const data = {
//     ok: true,
//     ip_address: ip,
//     user_agent: ua,
//   };

//   return NextResponse.json(data, { status: 200 });
// }

////////////////////////////////////////////////////////////
// Request IP Modules
// import requestIp from 'request-ip'
// import { NextApiRequest, NextApiResponse } from 'next';

// export default async function myRoute(
//   req: NextApiRequest,
//   res: NextApiResponse
// ) {
//   const detectedIp = requestIp.getClientIp(req)

//   return detectedIp;
// }

import { NextApiRequest, NextApiResponse } from "next"

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  // let ipAddress = req.headers["x-real-ip"] as string;

  // const forwardedFor = req.headers["x-forwarded-for"] as string || req.socket.remoteAddress;
  // if (!ipAddress && forwardedFor) {
  //   ipAddress = forwardedFor?.split(",").at(0) ?? "Unknown";
  // }
  let ipAddress = req.headers


  res.status(200).json(ipAddress)
}

export default handler