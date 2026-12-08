export const POLICY_STATUS_IDLE = 1;
export const POLICY_STATUS_READY = 16;
export const POLICY_STATUS_ACTIVE = 2;
export const POLICY_STATUS_SUSPENDED = 4;
export const POLICY_STATUS_EXPIRED = 8;
export const POLICY_STATUS = [POLICY_STATUS_IDLE, POLICY_STATUS_READY, POLICY_STATUS_ACTIVE, POLICY_STATUS_SUSPENDED, POLICY_STATUS_EXPIRED]
export const POLICY_STAGE_NEW = 'N';
export const POLICY_STAGE_RENEW = 'R';
export const POLICY_STAGE = [POLICY_STAGE_NEW, POLICY_STAGE_RENEW]

// Selector shown in the policy form: either the historical product picker ("products")
// or the contribution plan picker ("contributions"). Configured through
// `fe-policy.productsOrContributions`, defaults to "products" for backward compatibility.
export const PRODUCTS_OR_CONTRIBUTIONS_CONFIG = "productsOrContributions"
export const POLICY_PRODUCT_MODE = "products"
export const POLICY_CONTRIBUTION_PLAN_MODE = "contributions"

export const getProductsOrContributions = (modulesManager) =>
    modulesManager?.getConf("fe-policy", PRODUCTS_OR_CONTRIBUTIONS_CONFIG, POLICY_PRODUCT_MODE)
    ?? POLICY_PRODUCT_MODE

export const RIGHT_POLICY = 101201 // supposed to be 101200 ... but in practice
export const RIGHT_POLICY_SEARCH = 101201
export const RIGHT_POLICY_ADD = 101202
export const RIGHT_POLICY_EDIT = 101203
export const RIGHT_POLICY_DELETE = 101204
export const RIGHT_POLICY_RENEW = 101205
export const RIGHT_POLICY_SUSPEND = 101203

export const POLICY_RENEWALS_REPORT_SORTING_CRITERION_DATE = "D"
export const POLICY_RENEWALS_REPORT_SORTING_CRITERION_RECEIPT = "R"
export const POLICY_RENEWALS_REPORT_SORTING_CRITERION_OFFICER = "O"
export const POLICY_RENEWALS_REPORT_SORTING_CRITERIA = [
    POLICY_RENEWALS_REPORT_SORTING_CRITERION_DATE,
    POLICY_RENEWALS_REPORT_SORTING_CRITERION_RECEIPT,
    POLICY_RENEWALS_REPORT_SORTING_CRITERION_OFFICER
]

export const CONTRIBUTION_PLAN_QUANTITY_LIMIT = 50;
