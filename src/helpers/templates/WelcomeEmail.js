export const welcomeEmailTemplate = (name) => `
  <div style="font-family: Arial; padding: 20px; background: #f7f7f7;">
    <div style="max-width: 600px; margin: auto; background: #fff; padding: 30px; border-radius: 8px;">
      <h2 style="color:#3E9D62;">Welcome to FT Nexavvy</h2>
      <p>Hi ${name || "User"},</p>
      <p>Thank you for joining our early access list! </p>
      <p>We will notify you as soon as FT Nexavvy goes live.</p>
      <p>Regards,<br>Team FT Nexavvy</p>
    </div>
  </div>
`;

export default welcomeEmailTemplate;