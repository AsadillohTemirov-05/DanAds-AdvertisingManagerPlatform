export enum CampaignStatus {
  DRAFT   = 'draft',
  ACTIVE  = 'active',
  PAUSED  = 'paused',
  ENDED   = 'ended',
  REMOVED = 'removed',
}

export enum AdStatus {
  ACTIVE   = 'active',
  PAUSED   = 'paused',
  REMOVED  = 'removed',
  PENDING  = 'pending',
  REJECTED = 'rejected',
}

export enum BillingStatus {
  PENDING   = 'pending',
  COMPLETED = 'completed',
  FAILED    = 'failed',
  REFUNDED  = 'refunded',
}

export enum KeywordMatchType {
  EXACT  = 'exact',
  PHRASE = 'phrase',
  BROAD  = 'broad',
}