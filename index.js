require('dotenv').config();

const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));

// The access token is read from .env so it is never committed to source control.
const PRIVATE_APP_ACCESS = process.env.HS_SERVICE_KEY;

// The custom object to work with. Set HS_CUSTOM_OBJECT in .env to the
// objectTypeId (e.g. "2-12345678") of the custom object in your test account.
const CUSTOM_OBJECT = process.env.HS_CUSTOM_OBJECT;

// The three custom properties surfaced on the homepage table and the form.
const PROPERTIES = ['name', 'pet_species', 'pet_breed'];

const HEADERS = {
    Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
    'Content-Type': 'application/json'
};

const BASE_URL = `https://api.hubapi.com/crm/v3/objects/${CUSTOM_OBJECT}`;

// TODO: ROUTE 1 - Create a new app.get route for the homepage to call your custom
// object data. Pass this data along to the front-end and create a new pug template
// in the views folder.

app.get('/', async (req, res) => {
    const params = { properties: PROPERTIES.join(','), limit: 100 };

    try {
        const resp = await axios.get(BASE_URL, { headers: HEADERS, params });
        const data = resp.data.results;
        res.render('homepage', {
            title: 'Custom Object Pets | Integrating With HubSpot I Practicum',
            data
        });
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).send('Unable to load custom object records. Check the server logs.');
    }
});

// TODO: ROUTE 2 - Create a new app.get route for the form to create or update new
// custom object data. Send this data along in the next route.

app.get('/update-cobj', async (req, res) => {
    const recordId = req.query.id;

    // No id in the query string means this is a "create" request, so render an
    // empty form. With an id, pre-fill the form with that record's current values
    // so the same form can also be used to update.
    if (!recordId) {
        return res.render('updates', {
            title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
            record: null
        });
    }

    try {
        const resp = await axios.get(`${BASE_URL}/${recordId}`, {
            headers: HEADERS,
            params: { properties: PROPERTIES.join(',') }
        });
        res.render('updates', {
            title: 'Update Custom Object Form | Integrating With HubSpot I Practicum',
            record: resp.data
        });
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).send('Unable to load that record. Check the server logs.');
    }
});

// TODO: ROUTE 3 - Create a new app.post route for the custom objects form to create
// or update your custom object data. Once executed, redirect the user to the homepage.

app.post('/update-cobj', async (req, res) => {
    const recordId = req.body.id;

    const properties = {
        name: req.body.name,
        pet_species: req.body.pet_species,
        pet_breed: req.body.pet_breed
    };

    try {
        if (recordId) {
            // An id was submitted, so update the existing record.
            await axios.patch(`${BASE_URL}/${recordId}`, { properties }, { headers: HEADERS });
        } else {
            // No id, so create a brand new record.
            await axios.post(BASE_URL, { properties }, { headers: HEADERS });
        }
        res.redirect('/');
    } catch (error) {
        console.error(error.response ? error.response.data : error.message);
        res.status(500).send('Unable to save the record. Check the server logs.');
    }
});

/**
 * * This is sample code to give you a reference for how you should structure your calls.

 * * App.get sample
app.get('/contacts', async (req, res) => {
    const contacts = 'https://api.hubspot.com/crm/v3/objects/contacts';
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    }
    try {
        const resp = await axios.get(contacts, { headers });
        const data = resp.data.results;
        res.render('contacts', { title: 'Contacts | HubSpot APIs', data });
    } catch (error) {
        console.error(error);
    }
});

 * * App.post sample
app.post('/update', async (req, res) => {
    const update = {
        properties: {
            "favorite_book": req.body.newVal
        }
    }
    const email = req.query.email;
    const updateContact = `https://api.hubapi.com/crm/v3/objects/contacts/${email}?idProperty=email`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };
    try {
        await axios.patch(updateContact, update, { headers } );
        res.redirect('back');
    } catch(err) {
        console.error(err);
    }
});
*/

// * Localhost
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
