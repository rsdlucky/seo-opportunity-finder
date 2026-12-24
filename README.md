
# SEO Opportunity Finder

A Google Apps Script that turns a Search Console query export into a short list of SEO opportunities. Built with AI assistance.

## What it flags

Position 8–20: queries close to page 1 or low on it

Low CTR: at least 100 impressions and CTR below 2%

Results go to an Opportunities tab, sorted by impressions, with a suggested action for each query.

## Setup

Create a Google Sheet and import sample_queries.csv (or your own Queries.csv) into a tab named Data.

Open Extensions → Apps Script, paste in Code.gs and save.

Select findOpportunities, click Run and approve the permissions.

After reloading the Sheet, you can also run it from the SEO menu.
Settings

Change MIN_IMPRESSIONS and LOW_CTR at the top of Code.gs.

## Limitations

Thresholds are starting points, not SEO standards. Expected CTR varies by position.

Suggested actions are rule-based and need human review.

It reads a manual export and does not connect to the Search Console API.

The sample data is made up. Do not upload client or company data to a public repository.
