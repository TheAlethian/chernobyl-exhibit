# Chernobyl: Survival & Legacy — A Museum Exhibit

This is an interactive web exhibit exploring the short and long-term survival of the 1986 Chernobyl nuclear disaster. It features research-backed content, data visualizations, survivor accounts, and artifact displays.

## Deployment to GitHub Pages

To deploy this exhibit as a permanent website using GitHub Pages, please follow these steps:

1.  **Create a New GitHub Repository:**
    *   Go to [GitHub](https://github.com/) and log in to your account.
    *   Click the "+" icon in the top right corner and select "New repository."
    *   Name your repository (e.g., `chernobyl-exhibit` or `your-username.github.io` for a user page).
    *   Choose "Public" for visibility.
    *   **Do NOT** initialize the repository with a README, .gitignore, or license.
    *   Click "Create repository."

2.  **Connect Your Local Repository to GitHub:**
    *   Open your terminal or command prompt.
    *   Navigate to the `chernobyl-exhibit` directory on your local machine.
    *   Add the GitHub repository as a remote origin:
        ```bash
        git remote add origin https://github.com/your-username/your-repository-name.git
        ```
        (Replace `your-username` and `your-repository-name` with your actual GitHub username and repository name.)
    *   Push your local repository to GitHub:
        ```bash
        git branch -M main
        git push -u origin main
        ```

3.  **Configure GitHub Pages:**
    *   Once your code is pushed, go to your repository on GitHub.
    *   Click on the **"Settings"** tab.
    *   In the left sidebar, click on **"Pages"** under the "Code and automation" section.
    *   Under "Build and deployment," select **"Deploy from a branch"** as the source.
    *   For the "Branch" option, select `main` (or `master` if that's your default branch) and choose `/ (root)` for the folder.
    *   Click **"Save."**

4.  **Access Your Live Site:**
    *   GitHub Pages will build and deploy your site. This usually takes a few minutes.
    *   Once deployed, your site will be live at a URL similar to `https://your-username.github.io/your-repository-name/` (for a project page) or `https://your-username.github.io/` (for a user page).
    *   The exact URL will be displayed on the GitHub Pages settings page.

Enjoy your permanent Chernobyl Museum Exhibit!
