-- Enable Row Level Security on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE gps_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE behavior_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE fuel_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE cost_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE alert_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Admins can view all users" ON users FOR SELECT USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Users can update their own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Vehicles policies
CREATE POLICY "All authenticated users can view vehicles" ON vehicles FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage vehicles" ON vehicles FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Drivers policies
CREATE POLICY "All authenticated users can view drivers" ON drivers FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Drivers can view their own data" ON drivers FOR SELECT USING (
  user_id = auth.uid()
);
CREATE POLICY "Admins can manage drivers" ON drivers FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- GPS Tracking policies
CREATE POLICY "All authenticated users can view GPS data" ON gps_tracking FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "System can insert GPS data" ON gps_tracking FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Maintenance Records policies
CREATE POLICY "All authenticated users can view maintenance" ON maintenance_records FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage maintenance" ON maintenance_records FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Inspections policies
CREATE POLICY "All authenticated users can view inspections" ON inspections FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins and analysts can create inspections" ON inspections FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'analyst'))
);
CREATE POLICY "Admins can manage inspections" ON inspections FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Inspection Items policies
CREATE POLICY "All authenticated users can view inspection items" ON inspection_items FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins and analysts can manage inspection items" ON inspection_items FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'analyst'))
);

-- Behavior Events policies
CREATE POLICY "All authenticated users can view behavior events" ON behavior_events FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Drivers can view their own events" ON behavior_events FOR SELECT USING (
  EXISTS (SELECT 1 FROM drivers WHERE id = behavior_events.driver_id AND user_id = auth.uid())
);
CREATE POLICY "System can insert behavior events" ON behavior_events FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Routes policies
CREATE POLICY "All authenticated users can view routes" ON routes FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage routes" ON routes FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Tasks policies
CREATE POLICY "All authenticated users can view tasks" ON tasks FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Drivers can view their assigned tasks" ON tasks FOR SELECT USING (
  EXISTS (SELECT 1 FROM drivers WHERE id = tasks.driver_id AND user_id = auth.uid())
);
CREATE POLICY "Admins can manage tasks" ON tasks FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Fuel Records policies
CREATE POLICY "All authenticated users can view fuel records" ON fuel_records FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage fuel records" ON fuel_records FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Cost Records policies
CREATE POLICY "All authenticated users can view cost records" ON cost_records FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage cost records" ON cost_records FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Alert Rules policies
CREATE POLICY "All authenticated users can view alert rules" ON alert_rules FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage alert rules" ON alert_rules FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Alerts policies
CREATE POLICY "All authenticated users can view alerts" ON alerts FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage alerts" ON alerts FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
);

-- Notifications policies
CREATE POLICY "Users can view their own notifications" ON notifications FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users can update their own notifications" ON notifications FOR UPDATE USING (user_id = auth.uid());
CREATE POLICY "System can create notifications" ON notifications FOR INSERT WITH CHECK (auth.role() = 'authenticated');
