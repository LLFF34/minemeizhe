const fs = require('fs');
const path = require('path');

/**
 * 从指定文件中提取所有productId
 * @param {string} filePath - 文件路径
 * @returns {string[]} 提取到的productId数组
 */
function extractProductIds(filePath) {
  try {
    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      throw new Error(`文件不存在: ${filePath}`);
    }
    
    // 读取文件内容
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    // 使用正则表达式匹配所有productId
    const productIdRegex = /"productId":\s*"([^"]+)"/g;
    const productIds = [];
    let match;
    
    // 查找所有匹配项
    while ((match = productIdRegex.exec(fileContent)) !== null) {
      productIds.push(match[1]);
    }
    
    return productIds;
  } catch (error) {
    console.error('提取productId时出错:', error.message);
    return [];
  }
}

// 使用绝对路径定位目标文件（已修改为绝对路径）
const targetFilePath = path.join(path.dirname(__dirname), 'cypress', 'e2e', 'ceshi.js');

// 执行提取并输出结果
const ids = extractProductIds(targetFilePath);
console.log(`共找到 ${ids.length} 个productId:`);
// 每个ID单独一行输出
ids.forEach(id => console.log(id));