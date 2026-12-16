# Florence Tours & Travel

A static website for a Kenyan tours and travel business. It sells safari, lake and beach packages built from local Kenyan hotels and lodges, domestic airlines and the Madaraka Express (SGR), priced below what a traveller pays booking each part separately.

Open `index.html` in a browser. There is no build step and no server code, so it can be hosted on GitHub Pages, Netlify or any static host.

## What's on the site

- **Offers**: 16 packages across 10 destinations (Maasai Mara, Diani, Lake Naivasha, Amboseli, Samburu, Tsavo, Lake Nakuru, Watamu/Malindi, Lamu, Kisumu), filterable by safari, beach, lakes, fly-in, SGR and festive season. Each card shows the "book it yourself" price, the Florence price and the saving, with a line-by-line price breakdown and its sources.
- **Destinations** with how to get there and the lowest offer price.
- **Hotels & lodges** with published 2026 rates.
- **Airlines & SGR**: Kenya Airways, Jambojet, Skyward Express, Safarilink, AirKenya Express, Governors' Aviation, Mombasa Air Safari and Madaraka Express, with route fares.
- **Trip builder**: pick a package, add hotel nights and travellers, and get a group quote (5% off for 4+, 8% off for 8+).
- **Enquiry form** that opens WhatsApp (or email) with the booking details filled in.

## Before going live

Edit `assets/data.js`:

1. `business`: set the real phone, `whatsapp` number (digits only, e.g. `254712345678`) and email. They are placeholders now.
2. Check each offer `price` against the contract rates you actually get from the hotels, airlines and transport partners.
3. `usdToKes`: the exchange rate used for USD supplier rates (set to 129).

## How the offer prices were set

For each package, the "book it yourself" price is either the sum of the parts at published prices (flights, hotel nights, park fees) or, where marked *benchmark*, the published price of the same trip from other Nairobi operators. The Florence price is set 10 to 17% below that. The margin depends on getting tour-operator net rates (usually below public rack rates), filling mid-week rooms and using the SGR instead of flights. Road transfer lines marked *estimate* are not from a published source and should be replaced with your transport partner's rates.

All prices are per person sharing at the Kenyan citizen rate, in KES, collected in December 2026.

## Sources

- Kenya Airways domestic fares: https://www.kenya-airways.com/en_ke/domestic-flights-in-kenya
- The Kenya Times, domestic airline fares (Skyward, Jambojet, Safarilink, KQ): https://thekenyatimes.com/travel/affordable-airlines-fare/
- Madaraka Express fares: https://thekenyatimes.com/latest-kenya-times-news/madaraka-express-train-fares-guide-nairobi-mombasa-ticket-classes-and-routes-explained/
- Masai Mara safari costs (flights, camps): https://masaimara.info/masai-mara-safari-cost/
- Masai Mara reserve fees 2026: https://www.masaimara.travel/park-entry-fees.php
- Masai Mara lodges: https://thekenyatimes.com/travel/best-luxury-lodges-and-camps-in-masai-mara-where-to-stay-in-kenya/
- Mara Serena rates: https://www.africanmeccasafaris.com/travel-guide/kenya/accommodation/masai-mara/central/mara-serena-safari-lodge/room-rates
- Lake Naivasha Sopa 2026: https://naivashahotels.com/kenya/sopa-lodge-naivasha/
- Lake Naivasha Resort 2026: https://authenticadventures.co.ke/lake-naivasha-resort/
- Diani hotels: https://www.booking.com/city/ke/diani-beach.html
- Resident packages 2026: https://authenticadventures.co.ke/residents/
- Christmas packages 2026: https://authenticadventures.co.ke/christmas-holiday-packages-kenya/
- Kenya packages 2026/27: https://snapshottoursandsafaris.com/packages/
