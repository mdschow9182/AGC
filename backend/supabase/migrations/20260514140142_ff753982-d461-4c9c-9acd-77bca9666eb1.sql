
-- Restrict plants SELECT policies to authenticated users
DROP POLICY IF EXISTS "Admins can view all plants" ON public.plants;
DROP POLICY IF EXISTS "Operators can view assigned plants" ON public.plants;
DROP POLICY IF EXISTS "Admins can manage plants" ON public.plants;

CREATE POLICY "Admins can view all plants"
ON public.plants FOR SELECT TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Operators can view assigned plants"
ON public.plants FOR SELECT TO authenticated
USING (EXISTS (
  SELECT 1 FROM user_plant_assignments
  WHERE user_plant_assignments.user_id = auth.uid()
    AND user_plant_assignments.plant_id = plants.id
));

CREATE POLICY "Admins can manage plants"
ON public.plants FOR ALL TO authenticated
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

-- Restrict profiles policies to authenticated users
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Admins can update any profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;

CREATE POLICY "Admins can view all profiles"
ON public.profiles FOR SELECT TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can update any profile"
ON public.profiles FOR UPDATE TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Restrict user_roles policies to authenticated users
DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can view their own role" ON public.user_roles;

CREATE POLICY "Admins can view all roles"
ON public.user_roles FOR SELECT TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can manage roles"
ON public.user_roles FOR ALL TO authenticated
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

CREATE POLICY "Users can view their own role"
ON public.user_roles FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- Restrict user_plant_assignments policies to authenticated users
DROP POLICY IF EXISTS "Admins can view all assignments" ON public.user_plant_assignments;
DROP POLICY IF EXISTS "Admins can manage assignments" ON public.user_plant_assignments;
DROP POLICY IF EXISTS "Users can view their own assignments" ON public.user_plant_assignments;

CREATE POLICY "Admins can view all assignments"
ON public.user_plant_assignments FOR SELECT TO authenticated
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can manage assignments"
ON public.user_plant_assignments FOR ALL TO authenticated
USING (is_admin(auth.uid()))
WITH CHECK (is_admin(auth.uid()));

CREATE POLICY "Users can view their own assignments"
ON public.user_plant_assignments FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- Fix mutable search_path on helper function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;
