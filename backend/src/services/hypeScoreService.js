export function hypeScoreService(products, sourcePosts) {
  const postTotalsByProduct = sourcePosts.reduce((acc, post) => {
    const current = acc.get(post.productId) ?? { mentions: 0, score: 0 };
    const weightedScore = post.upvotes + post.commentsCount * 2;

    acc.set(post.productId, {
      mentions: current.mentions + 1,
      score: current.score + weightedScore
    });

    return acc;
  }, new Map());

  return products
    .map((product) => {
      const totals = postTotalsByProduct.get(product.id) ?? { mentions: 0, score: 0 };
      return {
        ...product,
        mentionCount: totals.mentions,
        hypeScore: totals.score
      };
    })
    .sort((a, b) => b.hypeScore - a.hypeScore)
    .map((product, index) => ({
      rank: index + 1,
      ...product
    }));
}
