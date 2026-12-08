CREATE TABLE public.level_one_whitelist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phone_normalized text NOT NULL,
  member_id text,
  name text,
  source text NOT NULL DEFAULT 'Current_Associates_APL_2.xlsx',
  added_by uuid,
  added_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  revoked_by uuid,
  revoked_reason text
);
CREATE UNIQUE INDEX level_one_whitelist_active_phone ON public.level_one_whitelist(phone_normalized) WHERE revoked_at IS NULL;
GRANT SELECT, INSERT, UPDATE ON public.level_one_whitelist TO authenticated;
GRANT ALL ON public.level_one_whitelist TO service_role;
ALTER TABLE public.level_one_whitelist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read level one whitelist" ON public.level_one_whitelist FOR SELECT TO authenticated USING (public.is_admin_or_super_admin());
CREATE POLICY "Super admins add to level one whitelist" ON public.level_one_whitelist FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'super_admin'));
CREATE POLICY "Super admins revoke level one whitelist" ON public.level_one_whitelist FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'super_admin')) WITH CHECK (public.has_role(auth.uid(), 'super_admin'));
COMMENT ON TABLE public.level_one_whitelist IS 'Permanent owner-approved Level 1 associates. Never deleted; revoke via revoked_at. Opt-outs always override.';
INSERT INTO public.level_one_whitelist (phone_normalized, member_id, name) VALUES
('+27847002524','1280157','Lulu James Ndabandaba'),
('+27843209995','1228309','Busisiwe Mancunga'),
('+27839891193','1437941','Maile Disman Jetron'),
('+27833672027','1333655','Phumlani Gqininkomo'),
('+27833169943','1841530','Nchele Phahlane'),
('+27829655720','1252394','Ntsikelelo Sigcau'),
('+27828946274','1616786','Nkateko Diale'),
('+27826131208','1749211','Nomazwe Potane'),
('+27825420897','1074197','April Siluleko Corny'),
('+27823488376','1146767','Kgabo David Ngoepe'),
('+27823119671','1377293','Matome Mokgobu'),
('+27793952588','1292358','Dikgari Mmamoeti Irene'),
('+27793441360','1494019','Mailer Khunou'),
('+27789790320','864639','Rebecca Semelane'),
('+27787266414','1613355','Luke Hengechefu'),
('+27784928270','1761553','Shemase  Vutlharhi Chauke'),
('+27783174701','1401471','Shongwe Fikile Maria'),
('+27780326168','1402550','Sinazo Xoko'),
('+27769270827','1498636','Ledwaba Matsobane isaac Isaac matsobane'),
('+27768946723','1624808','Siziwe Dingalibala'),
('+27738692131','1657696','Malibongwe Njangwini'),
('+27737376660','1359640','Nonzukiso Mpondwana'),
('+27737116489','1491414','Keamogetswe Maledu'),
('+27736746553','1378690','Siphiwo Boy Vokwana'),
('+27735580306','1054959','Dineo Rammekwa'),
('+27734106882','1798293','Sibusiso Matola'),
('+27730153835','1581128','Rebecca Mtunzi'),
('+27729394804','1678649','Sekukutu Herman Malatji'),
('+27726663473','1449202','Morwadi Sello'),
('+27725840266','1528837','Pumza Mdlodlongi'),
('+27724737409','1392817','Witness Sikhwari'),
('+27723781854','1650254','Mlungisi Myeni'),
('+27721819113','1454464','Mathunyane Stephen Ramotjatji'),
('+27721260088','1230521','Mnguni Joseph Bongane'),
('+27719614394','1085028','Masimtembe Bam'),
('+27714117126','1006174','Withness Zanele'),
('+27713021310','1522940','California Ngwenya'),
('+27695368680','1319171','Buhle Vanto'),
('+27683732417','1198926','Luzuko Ketye'),
('+27663468729','1292795','Tembeka Maseti'),
('+27662660052','1181576','Simon Manabile'),
('+27640798580','1301138','Winnifred Mbonyana'),
('+27633193874','1276510','Vincent Manoko Rathokolo'),
('+27630978116','1823467','Bongiwe Mkiva'),
('+27625660803','1313192','Ntshalintshali Absalom Nkosinathi'),
('+27608237407','934517','Tlounyana Mafoyane'),
('+2782726661','1789715','Thanduxolo Mathebula');
INSERT INTO public.integration_settings (key, value)
SELECT k, v FROM (VALUES
  ('level1_whitelist_enabled','true'),
  ('level1_batch_size','5'),
  ('level1_batch_gap_minutes','30'),
  ('level1_min_gap_seconds','90')
) s(k,v) WHERE NOT EXISTS (SELECT 1 FROM public.integration_settings i WHERE i.key = s.k);