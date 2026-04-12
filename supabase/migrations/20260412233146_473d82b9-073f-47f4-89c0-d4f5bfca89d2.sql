
CREATE OR REPLACE FUNCTION public.assign_admin_role()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.email IN (
    'admin2@gmail.com',
    'ndashiloyick0@gmail.com',
    'nebaeric196@gmail.com',
    'bpearlykay@gmail.com',
    'hanceh309@gmail.com'
  ) THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$function$;
