const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {

  const { subscriptionId, userId, planId, paymentId, method } = req.body;

  const startDate = new Date();
  const endDate = new Date();

  endDate.setMonth(endDate.getMonth() + 1);

  const insertSubscription = `
    INSERT INTO user_subscription
    (SubscriptionID, StartDate, EndDate, Status, UserID, PlanID)
    VALUES (?, ?, ?, 'Active', ?, ?)
  `;

  db.query(
    insertSubscription,
    [subscriptionId, startDate, endDate, userId, planId],
    (err) => {

      if (err) {
        console.error(err);
        return res.status(500).send("Subscription failed");
      }

      const insertPayment = `
        INSERT INTO payment
        (PaymentID, Amount, Method, Status, SubscriptionID)
        VALUES (?, 9.99, ?, 'Success', ?)
      `;

      db.query(
        insertPayment,
        [paymentId, method, subscriptionId],
        (err2) => {

          if (err2) {
            console.error(err2);
            return res.status(500).send("Payment failed");
          }

          res.send("Subscription successful");

        }
      );

    }
  );

});

module.exports = router;