# Acceptance Tests

## 1. Topic Page Load

**Test**: `/topics/sudan-crisis` loads article + curated social posts with reliability scores

**Steps**:
1. Navigate to `/topics/sudan-crisis`
2. Verify left panel shows trusted article (title, source, summary, link)
3. Verify right panel shows 5-8 curated social posts
4. Each post displays: author handle, platform, timestamp, reliability score badge
5. Posts are embedded or show preview player

**Expected**: Page loads in < 2 seconds, all content visible, reliability scores displayed

## 2. Curation Dashboard

**Test**: Curator can create topic, attach article, import social posts, publish

**Steps**:
1. Login as admin user
2. Navigate to `/dashboard/curations`
3. Create new topic (title, slug, summary, region, tags)
4. Select primary article from article picker
5. Import 3+ social posts via URL
6. Adjust reliability scores if needed
7. Click "Publish"

**Expected**: Topic appears in discovery feed, accessible at `/topics/{slug}`

## 3. Social Media Ingestion

**Test**: Scraper successfully ingests TikTok posts via Apify

**Steps**:
1. In admin dashboard, trigger scrape for topic with hashtag `#SudanCrisis`
2. Check background job logs
3. Verify posts appear in database with metadata (author, timestamp, embed_html)
4. Verify posts indexed in Elasticsearch

**Expected**: Posts ingested within 5 minutes, metadata complete, searchable

## 4. Reliability Scoring

**Test**: Reliability endpoint returns score with factors

**Steps**:
1. Create a social post with known characteristics
2. Call `GET /api/score?post_id={id}`
3. Verify response format

**Expected Response**:
```json
{
  "score": 82,
  "factors": ["matched to trusted article", "verified author", "verification assets attached"]
}
```

## 5. Stripe Subscription

**Test**: Stripe subscription activates access to topic pages

**Steps**:
1. Register new user
2. Navigate to `/subscribe`
3. Click "Subscribe Now"
4. Complete Stripe checkout (test mode)
5. Return to app
6. Navigate to `/topics/{slug}` (previously paywalled)

**Expected**: User can access full topic pages, subscription status shows "active"

## 6. Search Functionality

**Test**: Search returns relevant topics and posts

**Steps**:
1. Navigate to `/search?q=Sudan`
2. Verify results show:
   - Topics matching "Sudan" in title/summary
   - Social posts with "Sudan" in content
3. Click on result, verify navigation works

**Expected**: Results ranked by relevance, fuzzy matching works, navigation successful

## 7. Paywall Enforcement

**Test**: Free users see paywall on topic pages

**Steps**:
1. Logout or use incognito mode
2. Navigate to `/topics/{slug}`
3. Verify paywall message appears
4. Verify "Subscribe Now" button works
5. Verify "Browse Free Topics" links to discovery feed

**Expected**: Paywall blocks access, subscription CTA functional

## 8. Admin Topic CRUD

**Test**: Admin can create, update, delete topics

**Steps**:
1. Login as admin
2. Navigate to `/dashboard/topics`
3. Create new topic
4. Edit topic (change title, add tags)
5. Delete topic
6. Verify changes reflected in discovery feed

**Expected**: All CRUD operations work, changes persist, feed updates

## 9. Elasticsearch Indexing

**Test**: Topics and posts indexed in Elasticsearch

**Steps**:
1. Create new topic via admin
2. Check Elasticsearch index: `GET http://localhost:9200/topics/_search`
3. Verify topic document exists
4. Create social post
5. Check `posts` index
6. Verify post document exists

**Expected**: Documents indexed immediately, searchable via API

## 10. Ad Slot Display

**Test**: Ad slots appear on topic pages for active ads

**Steps**:
1. Create active ad via admin (placement: "bottom")
2. Navigate to topic page
3. Scroll to bottom
4. Verify ad card appears with organization, copy, CTA

**Expected**: Ad displays only if active, correct placement, CTA functional

