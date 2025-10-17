const token = 'BQCPmyM9KYm0PYcnjkSwwi4h3ljJpEQbNgTeC8EZwUUglqF6_t5RzSr50uZKCTITENReh23lSTxEGxyVC-7xZd8P5SrOweRy1Zeeel8kz9_1O0LIVnUkeXCosK3HjWSjblE5Va9ehRPiPgjH4lgSicQMPPZNenakWKUIP_mZZAj0VLFMyPKlDDfSwe2ATIYEuEgzoGXwMq_bLpCTjJ-sKkirqvUwn0ls3_26CJwtNHo71MlgE6bF5gs8BvYG7ETJlLP4rxX-49vl-f69HbhuculsAkJiHIHHxQ2NfEgbsEzEXAjMZg';

async function fetchWebApi(endpoint, method, body) {
    const res = await fetch(`https://api.spotify.com/${endpoint}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method,
        body: JSON.stringify(body)
    });
    return await res.json();
}

async function getCurrentTrack() {
    return(
        await fetchWebApi(
            'v1/me/player/currently-playing?market=BR', 'GET'
        ).item);
}

const currentTrack = await getCurrentTrack();
console.log(
    currentTrack
);