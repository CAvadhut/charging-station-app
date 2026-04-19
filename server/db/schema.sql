CREATE TABLE IF NOT EXISTS stations (
  id SERIAL PRIMARY KEY,
  station_name VARCHAR(150) NOT NULL,
  address TEXT NOT NULL,
  pin_code VARCHAR(6) NOT NULL,
  connector_type VARCHAR(50) NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('Operational', 'Maintenance', 'Inactive')),
  image_url TEXT NOT NULL,
  location_link TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_stations_status ON stations (status);
CREATE INDEX IF NOT EXISTS idx_stations_station_name ON stations (station_name);
CREATE INDEX IF NOT EXISTS idx_stations_address ON stations (address);

INSERT INTO stations (
  station_name,
  address,
  pin_code,
  connector_type,
  status,
  image_url,
  location_link
)
VALUES
  (
    'City Center Fast Charge',
    'MG Road, Bengaluru',
    '560001',
    'CCS',
    'Operational',
    'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=900&q=80',
    'https://maps.google.com/?q=12.9756,77.6050'
  ),
  (
    'Airport EV Hub',
    'Kempegowda International Airport, Bengaluru',
    '560300',
    'Type 2',
    'Maintenance',
    'https://images.unsplash.com/photo-1593941707882-a56bbc8dfdc5?auto=format&fit=crop&w=900&q=80',
    'https://maps.google.com/?q=13.1986,77.7066'
  ),
  (
    'Tech Park Charging Bay',
    'Whitefield Main Road, Bengaluru',
    '560066',
    'CCS',
    'Inactive',
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    'https://maps.google.com/?q=12.9698,77.7499'
  )
ON CONFLICT DO NOTHING;
