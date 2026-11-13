const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
  method: 'GET',
  headers: {
    'Accept': 'application/json'
  }
};

/**
 * GET /travel
 * Fetches all trips from the API and renders the travel listing page.
 */
const travel = async function (req, res, next) {
  await fetch(tripsEndpoint, options)
    .then(res => res.json())
    .then(json => {
      let message = null;
      if (!(json instanceof Array)) {
        message = 'API lookup error';
        json = [];
      } else {
        if (!json.length) {
          message = 'No trips exist in our database!';
        }
      }
      res.render('travel', { title: 'Travlr Getaways', trips: json, message });
    })
    .catch(err => res.status(500).send(err.message));
};

/**
 * GET /travel/:tripCode
 * Renders a simple detail page for a single trip.
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const tripDetail = async function (req, res) {
  res.render('trip-detail', { 
    title: 'Trip Detail',
    tripCode: req.params.tripCode 
  });
};

module.exports = {
  travel,
  tripDetail
};