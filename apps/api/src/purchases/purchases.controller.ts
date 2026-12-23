import { Body, Controller, Get, Post } from "@nestjs/common";
import { PurchasesService } from "./purchases.service.js";

@Controller("purchases")
export class PurchasesController {
  constructor(private readonly purchases: PurchasesService) {}

  @Post()
  save(@Body() body: { rows?: unknown }) {
    return this.purchases.save(body?.rows);
  }

  @Get("summary")
  summary() {
    return this.purchases.summary();
  }
}
