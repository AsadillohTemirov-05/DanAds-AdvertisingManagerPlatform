import {registerAs} from "@nestjs/config";

export default registerAs('app',()=>({
    name:process.env.APP_NAME||'Ads Platform',
    env:process.env.NODE_ENV||'development',
    port:parseInt(process.env.PORT||'3000'),
    apiPrefix:process.env.API_PREFIX||'api/v1',
    frontendUrl:process.env.FRONTEND_URL||'http://localhost:3001',
    corsOrigins:(process.env.CORS_ORIGINS||'http://localhost:3001').split('')
}))