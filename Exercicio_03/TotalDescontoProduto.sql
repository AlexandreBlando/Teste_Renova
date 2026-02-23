SELECT 
    P.ProductName,
    SUM(OD.UnitPrice * OD.Quantity * OD.Discount) AS TotalDesconto
FROM [Order Details] OD
JOIN Products P ON P.ProductID = OD.ProductID

GROUP BY P.ProductName
ORDER BY TotalDesconto DESC;