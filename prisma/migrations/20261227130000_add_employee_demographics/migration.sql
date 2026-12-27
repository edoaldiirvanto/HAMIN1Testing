CREATE TYPE "Gender" AS ENUM ('LAKI_LAKI', 'PEREMPUAN');
CREATE TYPE "MaritalStatus" AS ENUM ('BELUM_MENIKAH', 'MENIKAH');

ALTER TABLE "users"
ADD COLUMN "gender" "Gender",
ADD COLUMN "maritalStatus" "MaritalStatus";
