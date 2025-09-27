import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingBag } from "lucide-react"

const products = [
  {
    id: 1,
    name: "经典运动T恤",
    price: "¥299",
    originalPrice: "¥399",
    image: "/athletic-t-shirt-black.jpg",
    badge: "热销",
    colors: ["黑色", "白色", "灰色"],
  },
  {
    id: 2,
    name: "专业跑步鞋",
    price: "¥899",
    originalPrice: "¥1299",
    image: "/running-shoes-modern-design.jpg",
    badge: "新品",
    colors: ["黑白", "蓝色", "红色"],
  },
  {
    id: 3,
    name: "运动连帽衫",
    price: "¥599",
    originalPrice: "¥799",
    image: "/athletic-hoodie-pullover.jpg",
    badge: "限时优惠",
    colors: ["黑色", "灰色", "海军蓝"],
  },
  {
    id: 4,
    name: "运动帽",
    price: "¥199",
    originalPrice: "¥299",
    image: "/sports-cap-snapback-hat.jpg",
    badge: "精选",
    colors: ["黑色", "白色", "卡其色"],
  },
]

export function ProductShowcase() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">热门商品</h2>
            <p className="text-lg text-muted-foreground">精选优质运动装备</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/products">查看全部</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-accent text-accent-foreground">
                    {product.badge}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex flex-col gap-2">
                    <Button size="icon" variant="secondary" className="h-8 w-8">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="secondary" className="h-8 w-8">
                      <ShoppingBag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <h3 className="font-semibold mb-2 text-balance">{product.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg font-bold text-accent">{product.price}</span>
                  <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {product.colors.map((color, index) => (
                    <span key={index} className="text-xs bg-muted px-2 py-1 rounded">
                      {color}
                    </span>
                  ))}
                </div>
                <Button className="w-full" size="sm">
                  立即购买
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
