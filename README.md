# EcoLoop - Circular Economy Recycling

EcoLoop is a Next.js application designed to connect citizens with local recycling systems. Users can schedule doorstep waste pickups, earn credits based on the weight and type of waste, and redeem those credits for premium recycled products in the marketplace.

## 🚀 How to Push to GitHub (Clean & Fast)

If your previous push was taking too long, it's because it was trying to upload the `node_modules`. Follow these **"Nuclear Reset"** steps to fix it:

1. **Delete the old Git history**:
   ```bash
   rm -rf .git
   ```

2. **Initialize fresh**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: EcoLoop Circular Economy App"
   ```

3. **Link to GitHub**:
   ```bash
   git remote add origin https://github.com/munawwar-ahd/waste-management.git
   ```

4. **Push (Fast)**:
   ```bash
   git push -u origin main -f
   ```

### 🔑 Authentication Tip
When it asks for a password, **do not use your GitHub password**.
- Go to GitHub: **Settings > Developer Settings > Personal Access Tokens > Tokens (classic)**.
- Generate a new token with `repo` scopes.
- Use this **Token** as your password in the terminal.

## Features
- **User Dashboard**: Track environmental impact.
- **Pickup Scheduling**: Doorstep collection.
- **AI-Powered Logistics**: Optimized collector assignments.
- **Marketplace**: Redeem credits for eco-products.
