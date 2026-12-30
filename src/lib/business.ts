import { supabase } from './supabase';

export async function registerBusiness(
  name: string,
  description?: string,
  address?: string
) {
  const { data, error } = await supabase.rpc('register_business', {
    p_name: name,
    p_description: description ?? null,
    p_address: address ?? null,
  });
  if (error) throw error;
  return data as string; // returns new business_id
}

export async function getMyBusinesses() {
  const { data, error } = await supabase
    .from('business_members')
    .select('role, businesses ( id, name, description, address, created_at )');
  if (error) throw error;
  return data;
}

export async function createLoyaltyProgram(params: {
  businessId: string;
  version: number;
  title: string;
  ruleType: 'stamps' | 'spend';
  threshold: number;
  rewardTitle: string;
}) {
  const { data, error } = await supabase
    .from('loyalty_programs')
    .insert({
      business_id: params.businessId,
      version: params.version,
      title: params.title,
      rule_type: params.ruleType,
      threshold: params.threshold,
      reward_title: params.rewardTitle,
      is_active: true,
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function getBusinessPrograms(businessId: string) {
  const { data, error } = await supabase
    .from('loyalty_programs')
    .select('*')
    .eq('business_id', businessId)
    .order('version', { ascending: false });
  if (error) throw error;
  return data;
}