export function isCampaignLive(
  campaign: { startDate?: string | null; endDate?: string | null; active?: boolean | null },
  now = new Date()
): boolean {
  if (campaign.active === false) return false;
  if (campaign.startDate && new Date(campaign.startDate) > now) return false;
  if (campaign.endDate && new Date(campaign.endDate) < now) return false;
  return true;
}
