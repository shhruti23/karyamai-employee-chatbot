# Manual Testing Guide - Landing Page & Security Updates

## Testing Environment
- **Landing Page**: http://localhost:5174/ (Already running)
- **Main App**: Will need to start separately

---

## Part 1: Landing Page Visual Tests

### 1.1 Pricing Section Test
**URL**: http://localhost:5174/#pricing

**What to verify**:
1. ✅ Should see 3 pricing cards
2. ✅ First card: "Free Demo" - Free, with 7-day trial features
3. ✅ Second card: "Professional" - ₹49/employee/month (marked as "Most Popular")
4. ✅ Third card: "Enterprise" - Custom pricing

**Visual checks**:
- "Professional" card should be slightly larger and have a "Most Popular" badge
- Hover over cards - should see lift animation and gradient border glow
- Click "Start Free Demo" - should go to login page
- Click "Get Started" on Professional - should go to login page
- Click "Contact Sales" on Enterprise - should open email client

---

### 1.2 Features Section Test
**URL**: http://localhost:5174/#features

**What to verify**:
1. ✅ Should see 8 feature cards (not 6 anymore)
2. ✅ New cards should include:
   - "Project & Resource Management" (blue)
   - "Time & Expense Tracking" (cyan)
   - "Analytics & Dashboards" (amber)

**Visual checks**:
- Hover over any feature card
- Should see: 
  - Card lifts upward (translateY effect)
  - Gradient glow appears around border
  - Icon scales and rotates slightly
  - Enhanced shadow effect

---

### 1.3 Integration Filter Bug Fix Test
**URL**: http://localhost:5174/#integrations

**Steps**:
1. Scroll to "Connect What You Already Use" section
2. Click on "HR" filter
   - ✅ Should show only HR integrations (Keka, Workday)
3. Click on "Finance" filter
   - ✅ Should show only Finance integrations (SAP, Oracle)
4. Click on "Communication" filter
   - ✅ Should show communication tools (Slack, Gmail, Teams, Zoom)
5. **CRITICAL**: Click on "All" filter
   - ✅ Should show ALL 12 integrations again (not stuck on Communication)

**If bug still exists**: You'll see only Communication integrations even after clicking "All"

---

### 1.4 Demo Navigation Black Screen Fix Test
**URL**: http://localhost:5174/

**Steps**:
1. From landing page, click **"Watch Demo"** button (below "Start Free Trial")
   - ✅ Page should smoothly transition to demos page
   - ✅ Should NOT see black screen
   - ✅ Should see demo cards grid with search and filters

2. Click **"Back to Home"** button (top left)
   - ✅ Should smoothly return to landing page
   - ✅ Should NOT see black screen
   - ✅ Landing page should be fully rendered

3. Navigate directly to: http://localhost:5174/demos
   - ✅ Should load demos page properly
   - ✅ No black screen

**If bug still exists**: You'll see a black screen for 1-2 seconds before content appears

---

## Part 2: Protected Routes & Security Tests

### 2.1 Setup - Start Frontend App
```bash
cd c:\Users\Aakif Khan\karyam\karyamai\frontend
npm run dev
```
This should start on http://localhost:3000

---

### 2.2 Test Unauthorized Access
**Scenario**: Try to access protected pages without login

**Steps**:
1. Open new incognito window
2. Go to: http://localhost:3000/accounts
   - ✅ Should redirect to /login automatically
3. Go to: http://localhost:3000/hr
   - ✅ Should redirect to /login automatically
4. Go to: http://localhost:3000/workstream
   - ✅ Should redirect to /login automatically

**Expected**: ALL protected routes redirect to login when not authenticated

---

### 2.3 Test Department-Based Access Control
**Scenario**: Login as Accounts user, try to access HR dashboard via URL

**Steps**:
1. Login with Accounts credentials (password: AM1 or AE1)
2. You should see Accounts dashboard
3. **Manually type in URL bar**: http://localhost:3000/hr
4. Press Enter

**Expected**:
- ✅ Should immediately redirect back to /accounts
- ✅ Should NOT see HR dashboard
- ✅ Should NOT see error page

---

### 2.4 Test HR Department Access Control
**Scenario**: Login as HR user, try to access Accounts dashboard via URL

**Steps**:
1. Logout (if logged in)
2. Login with HR credentials (password: HRM1 or HRE1)
3. You should see HR dashboard
4. **Manually type in URL bar**: http://localhost:3000/accounts
5. Press Enter

**Expected**:
- ✅ Should immediately redirect back to /hr
- ✅ Should NOT see Accounts dashboard
- ✅ Should NOT see error page

---

### 2.5 Test Role Switching Prevention
**Scenario**: Login as employee, try to access manager routes

**Steps**:
1. Login with employee credentials (password: AE1, AE2, AE3, or HRE1)
2. Note the dashboard you land on
3. **Manually type in URL bar**: 
   - For Accounts employee: http://localhost:3000/accounts/manager
   - For HR employee: http://localhost:3000/hr/dashboard
4. Press Enter

**Expected**:
- ✅ Should redirect to appropriate employee dashboard
- ✅ Should NOT see manager-only features

---

### 2.6 Test Back Button After Logout (CRITICAL)
**Scenario**: After logout, back button should not work

**Steps**:
1. Login with any valid credentials
2. Navigate to your dashboard (it loads successfully)
3. Click **Logout** button
4. You should be on /login page
5. **Click browser's BACK button** (or press Alt + Left Arrow)

**Expected**:
- ✅ Should stay on /login page OR redirect to /login
- ✅ Should NOT see previous dashboard
- ✅ Should NOT be able to interact with app

**If bug exists**: You'll see the dashboard briefly before redirect

---

### 2.7 Test Admin Override (Bonus)
**Scenario**: Admin should access all departments

**Steps**:
1. Login with admin credentials (password: ABC123)
2. Manually navigate to:
   - http://localhost:3000/accounts ✅ Should work
   - http://localhost:3000/hr ✅ Should work
   - http://localhost:3000/admin ✅ Should work

**Expected**: Admin can access any department

---

## Part 3: Visual Polish Tests

### 3.1 Pricing Card Animations
**URL**: http://localhost:5174/#pricing

**Actions**:
1. Hover slowly over "Free Demo" card
2. Hover slowly over "Professional" card
3. Hover slowly over "Enterprise" card

**What to look for**:
- Smooth lift animation (card moves up)
- Gradient border appears on hover
- Shadow intensity increases
- CTA button scales slightly
- "Most Popular" badge has subtle pulse animation

---

### 3.2 Feature Card Animations
**URL**: http://localhost:5174/#features

**Actions**:
1. Hover over each feature card one by one

**What to look for**:
- Multi-color gradient glow appears (purple/pink/cyan)
- Icon rotates 5 degrees clockwise
- Icon scales up 10%
- Icon gets colored glow matching its theme
- Card lifts upward smoothly

---

## Part 4: Responsive Design Tests

### 4.1 Mobile View
**Actions**:
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl + Shift + M)
3. Select iPhone 12 Pro or similar
4. Navigate through landing page

**What to verify**:
- Pricing cards stack vertically
- Feature cards stack vertically
- Navigation shows hamburger menu
- "Watch Demo" button is full width
- All text is readable

---

## Part 5: Cross-Browser Tests (Optional)

If time permits, test on:
- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari (if on Mac)

Focus on:
- Pricing card animations
- Integration filters
- Demo page navigation
- Protected route redirects

---

## 🐛 Known Issues & Limitations

1. **Browser Automation**: Unable to test via automated browser (Playwright config issue)
2. **Session Management**: No auto-timeout implemented yet (future enhancement)
3. **Multi-device Sessions**: Not handled yet (future enhancement)

---

## 📋 Quick Test Checklist

### Landing Page:
- [ ] Pricing shows ₹49/employee/month
- [ ] 3 pricing tiers visible (Free Demo, Professional, Enterprise)
- [ ] 8 feature cards displayed
- [ ] Pricing cards animate on hover
- [ ] Feature cards animate on hover
- [ ] Integration filters work correctly
- [ ] "All" filter shows ALL integrations
- [ ] Demo page loads without black screen
- [ ] Back from demo works without black screen

### Security:
- [ ] Unauthenticated users redirected to login
- [ ] Accounts users can't access /hr via URL
- [ ] HR users can't access /accounts via URL
- [ ] Employees can't access manager routes
- [ ] Admin can access all departments
- [ ] Back button blocked after logout
- [ ] No role switching via URL manipulation

---

## 🎯 Success Criteria

**ALL of the following must be true**:
1. ✅ Pricing displays ₹49 per employee per month
2. ✅ Integration filter bug is fixed
3. ✅ Demo navigation works without black screen
4. ✅ Protected routes block unauthorized access
5. ✅ Department isolation works via URL
6. ✅ Back button is blocked after logout
7. ✅ Visual polish is evident (animations, hover effects)
8. ✅ No breaking changes to existing functionality

---

## 📞 Need Help?

If any test fails:
1. Check console for errors (F12 → Console)
2. Check network tab for failed requests
3. Clear browser cache and retry
4. Verify dev servers are running
5. Check the implementation summary document for details

---

**Testing Date**: _______________
**Tested By**: _______________
**Browser**: _______________
**Results**: PASS / FAIL (circle one)
