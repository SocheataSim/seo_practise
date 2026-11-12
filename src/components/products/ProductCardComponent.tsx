import { cn } from "cn";

import { Price, PriceValue } from "@/components/price";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";


export interface ProductPrice {
  regular?: number;
  sale?: number;
  currency?: string;
  price?:number;
}


export interface ProductResponse {
  badge?:string;
  id?: number;
  images: string[];
  title: string;
  description: string;
  category: string;
  price: number;
}

interface ProductCardComponentProps {
  className?: string;
  PRODUCT_CARD: ProductResponse
}

const ProductCardComponent = ({ className, PRODUCT_CARD }: ProductCardComponentProps) => {

  const imageSrc = PRODUCT_CARD.images[0] && PRODUCT_CARD.images.length > 0 ? PRODUCT_CARD.images[0]: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnxZnbZvsXk53T1xlTyr0akcZc7UqplTdw3LQVYKMRzO4SsF9_uRmwgpY&s=10'
  return (
    <a
      href={'/product'}
      className={cn(
        "block max-w-md transition-opacity hover:opacity-80",
        className,
      )}
    >
      <Card className="h-full overflow-hidden p-0">
        <CardHeader className="relative block p-0">
          <AspectRatio ratio={1.268115942} className="overflow-hidden">
            <Image
             width={500}
             height={500}
              src={imageSrc}
              alt={PRODUCT_CARD.title}
              className="block size-full object-cover object-center"
            />
          </AspectRatio>
          {PRODUCT_CARD.badge && (
            <Badge
              style={{
                background: 'red',
              }}
              className="absolute inset-s-4 top-4"
            >
              {"Selling on trend"}
            </Badge>
          )}
        </CardHeader>
        <CardContent className="flex h-full flex-col gap-4 pb-6">
          <CardTitle className="text-xl font-semibold">
            {PRODUCT_CARD.title}
          </CardTitle>
          <CardDescription className="font-medium text-muted-foreground">
            {PRODUCT_CARD.description}
          </CardDescription>
          <div className="mt-auto">
            <Price onSale={PRODUCT_CARD.price != null} className="text-lg font-semibold">
              <PriceValue
                price={PRODUCT_CARD.price}
                currency={'USD'}
                variant="regular"
              />
              <PriceValue price={PRODUCT_CARD.price} currency={'USD'} variant="sale" />
            </Price>
          </div>
        </CardContent>
      </Card>
    </a>
  );
};

export { ProductCardComponent };
