ALTER TABLE "cart_item" ADD COLUMN "material" text DEFAULT 'a_definir' NOT NULL;--> statement-breakpoint
ALTER TABLE "order_item" ADD COLUMN "material" text DEFAULT 'a_definir' NOT NULL;