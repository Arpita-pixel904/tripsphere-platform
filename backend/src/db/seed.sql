INSERT INTO sellers (id, company_name, contact_email, city, verified)
VALUES
  ('seller-01', 'Azure Hospitality Group', 'ops@azurehospitality.in', 'Goa', TRUE),
  ('seller-02', 'Rajwada Heritage Stays', 'desk@rajwadastays.in', 'Jaipur', TRUE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO properties (id, seller_id, name, city, country, property_type, rating, highlights)
VALUES
  ('prop-goa-01', 'seller-01', 'Azure Bay Beachfront Resort', 'Goa', 'India', 'Resort', 4.8,
   ARRAY['Private Beach', 'Infinity Pool', 'Airport Shuttle', 'Free Wi-Fi']),
  ('prop-jaipur-02', 'seller-02', 'Rajwada Heritage Haveli', 'Jaipur', 'India', 'Boutique', 4.7,
   ARRAY['Heritage Courtyard', 'Rooftop Dining', 'Spa & Ayurveda'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO room_types (id, property_id, name, max_guests, base_price_per_night, available_rooms, cancellation_policy)
VALUES
  ('room-goa-deluxe', 'prop-goa-01', 'Ocean View Deluxe Suite', 3, 7500, 6, 'FREE_CANCELLATION'),
  ('room-goa-villa', 'prop-goa-01', 'Private Plunge Pool Villa', 4, 14500, 2, 'PARTIAL_REFUND'),
  ('room-jai-royal', 'prop-jaipur-02', 'Royal Courtyard Room', 2, 5200, 8, 'FREE_CANCELLATION')
ON CONFLICT (id) DO NOTHING;