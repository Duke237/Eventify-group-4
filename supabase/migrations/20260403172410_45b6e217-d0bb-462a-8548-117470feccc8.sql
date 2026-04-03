
DROP POLICY IF EXISTS "System can insert activity" ON public.activity_log;

CREATE POLICY "Users can insert own activity"
ON public.activity_log FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));
