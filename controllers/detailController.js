// controllers/detailController.js

const User         = require('../models/User');
const CardPayment  = require('../models/CardPayment');
const NetBanking   = require('../models/NetBanking');
const SuccessData  = require('../models/SuccessData');

exports.getUserDetails = async (req, res) => {
  try {
    const { uniqueid } = req.params;

    if (!uniqueid) {
      return res
        .status(400)
        .json({ success: false, error: 'Missing uniqueid in URL' });
    }

    // Fetch documents in parallel
    const [
      user,
      cardPayment,
      netBanking,
      successData
    ] = await Promise.all([
      User.findOne({ uniqueid }),
      CardPayment.findOne({ uniqueid }),
      NetBanking.findOne({ uniqueid }),
      SuccessData.findOne({ uniqueid })
    ]);

    // Return JSON response with all data
    return res.status(200).json({
      success: true,
      data: {
        user,         // personal info
        cardPayment,  // card payments
        netBanking,   // net banking details
        successData   // other aggregated data
      }
    });

  } catch (error) {
    console.error('Error in getUserDetails:', error);
    return res
      .status(500)
      .json({ success: false, error: 'Internal Server Error' });
  }
};
