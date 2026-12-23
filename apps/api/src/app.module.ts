import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { PurchasesModule } from "./purchases/purchases.module.js";

@Module({
  imports: [PurchasesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
