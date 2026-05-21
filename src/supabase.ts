import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yzpaxfvkgmerghtfolpm.supabase.co'
const supabaseKey = 'sb_publishable_wlOyPTxQuAwixqLNT4pZ_w_WOfaqujU'

export const supabase = createClient(
supabaseUrl,
supabaseKey
)