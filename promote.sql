UPDATE "User" SET role = 'ADMIN' WHERE email = 'admin@alzatuvoz.cl';
INSERT INTO "User" (id, email, password, alias, role, "updatedAt")
SELECT gen_random_uuid(), 'admin@alzatuvoz.cl', '$2b$10$YourHashedPasswordHere', 'Admin', 'ADMIN', now()
WHERE NOT EXISTS (SELECT 1 FROM "User" WHERE email = 'admin@alzatuvoz.cl');
