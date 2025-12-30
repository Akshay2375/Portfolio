# Akshay Mundle - Portfolio Website

A clean, professional portfolio website for Akshay Mundle, Backend Engineer.

## Features

- **Responsive Design**: Works seamlessly on all devices (desktop, tablet, mobile)
- **Modern UI**: Clean, minimalist design with professional aesthetics
- **Easy to Edit**: Simple HTML/CSS/JS structure for quick updates
- **Performance**: Lightweight and fast-loading
- **SEO Friendly**: Semantic HTML structure

## Sections

1. **Hero**: Introduction with name, title, and tagline
2. **About**: Professional summary
3. **Skills**: Backend technologies, databases, and DSA skills
4. **Projects**: Showcase of backend projects
5. **Problem Solving**: LeetCode practice and stats
6. **Contact**: Email, GitHub, and LinkedIn links

## How to Edit

### Update Personal Information

1. **Contact Links** (in `index.html`):
   - Email: Line 144 - Update `href="mailto:your-email@example.com"`
   - GitHub: Line 152 - Update `href="https://github.com/yourusername"`
   - LinkedIn: Line 160 - Update `href="https://linkedin.com/in/yourusername"`
   - LeetCode: Line 127 - Update `href="https://leetcode.com/yourusername"`

2. **Projects**:
   - Add/edit projects in the "Projects Section" (starting at line 84)
   - Update project title, description, tech stack, and GitHub link

3. **Skills**:
   - Modify skills in the "Skills Section" (starting at line 58)
   - Add or remove skills from each category

4. **Stats**:
   - Update LeetCode stats in `script.js` (lines 48-49)
   - Change the placeholder values to your actual stats

### Customize Colors

Edit the CSS variables in `styles.css` (lines 10-18):

```css
--color-bg: #ffffff;
--color-primary: #2563eb;
/* etc. */
```

### Deploy

Simply upload all files to any web hosting service:
- GitHub Pages
- Netlify
- Vercel
- Any traditional web host

## Files Structure

```
├── index.html      # Main HTML file
├── styles.css      # All styling
├── script.js       # Interactive functionality
└── README.md       # This file
```

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

---

Built with HTML, CSS, and JavaScript. No frameworks required.
