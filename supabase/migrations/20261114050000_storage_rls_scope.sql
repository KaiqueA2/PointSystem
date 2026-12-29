drop policy if exists certificates_storage_select_self_or_professor on storage.objects;
create policy certificates_storage_select_self_or_class_professor on storage.objects
for select to authenticated
using (
  bucket_id = 'certificates'
  and (
    owner_id = auth.uid()
    or exists (
      select 1
      from public.certificates cert
      where cert.certificate_url = name
        and public.is_student_of_professor(cert.student_id)
    )
  )
);
