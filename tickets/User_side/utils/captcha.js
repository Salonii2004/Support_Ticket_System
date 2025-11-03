const svgCaptcha = require("svg-captcha");

function generateCaptcha(req, res) {
    const captcha = svgCaptcha.create();
    req.session.captcha = captcha.text; // Store in session (not database)

    // console.log("=== CAPTCHA GENERATION ===");
    console.log("Generated CAPTCHA text:", captcha.text);
    // console.log("Session ID:", req.sessionID);
    console.log("Session captcha stored:", req.session.captcha);

    res.type("svg");
    res.send(captcha.data);
}

function verifyCaptcha(req, res, next) {
    const { captcha } = req.body;

    // console.log("=== CAPTCHA VERIFICATION ===");
    console.log("Session ID:", req.sessionID);
    console.log("User entered captcha:", captcha);
    console.log("Session stored captcha:", req.session.captcha);

    if (!captcha || !req.session.captcha) {
        console.log("ERROR: Captcha missing in request or session");
        return res.send(`
            <script>
                alert('CAPTCHA is required.');
                window.history.back();
            </script>
        `);
    }

    if (captcha !== req.session.captcha) {
        console.log("ERROR: Captcha mismatch");
        console.log("Expected:", req.session.captcha);
        console.log("Received:", captcha);
        return res.send(`
            <script>
                alert('Incorrect CAPTCHA. Please try again.');
                window.history.back();
            </script>
        `);
    }

    console.log("SUCCESS: CAPTCHA verified!");
    next(); // Proceed to ticket creation
}

module.exports = { generateCaptcha, verifyCaptcha };
