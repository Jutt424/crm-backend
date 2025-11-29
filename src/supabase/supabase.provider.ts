import { createClient } from "@supabase/supabase-js";
import { ConfigService } from "@nestjs/config";

export const supabaseProvider = {
    provide: "SUPABASE",
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
        const url = configService.get<string>("SUPABASE_URL");
        const key = configService.get<string>("SUPABASE_SERVICE_ROLE_KEY");
        if (!url || !key) throw new Error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
        return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });

    },
};