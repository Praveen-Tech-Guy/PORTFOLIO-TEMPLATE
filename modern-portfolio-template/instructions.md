# Modern Portfolio Template Documentation

Thank you for purchasing this portfolio template! This template is built with HTML, JavaScript, and Tailwind CSS. It is designed to be easy to edit, even if you don't have extensive coding knowledge.

## 🚀 Quick Start

1. Unzip the folder.
2. Double-click `index.html` to open it in your browser.
3. To edit, right-click `index.html` and select "Open with" -> Notepad, VS Code, or any text editor.

## 🎨 How to Edit

### 1. Changing Text
Look for the white text in the code. For example, to change the Hero headline, find:
`Creative <br> Developer.`
And replace it with your own text.

### 2. Changing Images
1. Place your new images in the `assets/images/` folder.
2. In `index.html`, look for `src="..."`.
   *Example:* 
   Change: `<img src="https://ui-avatars.com..." ...>` 
   To: `<img src="assets/images/my-photo.jpg" ...>`

### 3. Changing Colors
This template uses Tailwind CSS. In the `<head>` section of `index.html`, find the `script` tag containing `tailwind.config`. 
You can change the `brand` colors hex codes there.

```javascript
colors: {
    brand: {
        500: '#8b5cf6', // Change this hex code for the main color
        ...
    }
}