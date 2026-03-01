import { mockProducts, mockSourcePosts } from "../data/mockSourcePosts.js";
import { hypeScoreService } from "../services/hypeScoreService.js";

export function getHypedProductsToday(_req, res) {
  const rankedProducts = hypeScoreService(mockProducts, mockSourcePosts);

  res.json({
    generatedAt: new Date().toISOString(),
    products: rankedProducts
  });
}
