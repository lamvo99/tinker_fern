# Ads readiness — 2026-12-02

Automated, verifiable checks only. This is not a guarantee of ad-network approval.

| Check | Actual | Target/status |
| --- | --- | --- |
| Live tool pages | 16 | ≥ 30 before applying (currently NOT MET) |
| Guides | 6 | ≥ 15 before applying (currently NOT MET) |
| Noindex pages | 4 | Expected: search, offline, 404, apps while empty |
| About word count | 672 | Real identity required (owner) |
| Contact word count | 540 | Working channel required (owner) |
| Analytics vendor | none configured | Owner decision |
| Ads script | none | ADS_ENABLED=false |
| ads.txt | no seller lines | Website ads disabled (ADS_ENABLED=false) |
| app-ads.txt | `google.com, pub-4866302454754589, DIRECT, f08c47fec0942fa0` | Published for AdMob app verification |
| Broken internal links | checked by `npm run check:links` | Must pass |

## Blockers before applying

1. Content volume is below the 30 tools / 15 guides guideline.
2. About/Contact need real owner identity and a monitored contact channel.
3. Ad network and CMP/publisher ID have not been selected.
4. Privacy copy must be updated for the actual ad partners and consent model.
