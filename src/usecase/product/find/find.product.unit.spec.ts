import Product from "../../../domain/product/entity/product";
import FindCustomerUseCase from "../../customer/find/find.customer.usecase";
import FindProductUseCase from "./find.product.usecase";

const product = new Product("123", "café", 10);

const MockRepository = () => {
    return {
        find: jest.fn().mockRejectedValue(Promise.resolve(product)),
        findAll: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
    }
}

describe("Unit Test find product use case", () => {
    it("should find a product", async () => {
        const productRepository = MockRepository();
        const useCase = new FindCustomerUseCase(productRepository)

        const input = {
            id: "123",
        }

        const output = {
            id: "123",
            name: "café",
            price: 10
        }

        const result = await useCase.execute(input);

        expect(result).toEqual(output);
    })

    it("should not find a product", async () => {
        const productRepository = MockRepository();
        productRepository.find.mockImplementation(() => {
            throw new Error("Product not found");
        })

        const usecase = new FindProductUseCase(productRepository);

        const input = {
            id: "123",
        }

        expect(() => {
            return usecase.execute(input);
        }).rejects.toThrow("Product not found");
    })
})