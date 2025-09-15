const fs = require('fs');
const path = require('path');

/**
 * 从指定文件中提取所有"name"字段值
 * @param {string} filePath - 文件路径
 * @returns {string[]} 提取到的name值数组
 */
function extractNames(filePath) {
  try {
    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      throw new Error(`文件不存在: ${filePath}`);
    }
    
    // 读取文件内容
    const fileContent = fs.readFileSync(filePath, 'utf8');
    
    // 使用正则表达式匹配所有"name"字段
    const nameRegex = /"name":\s*"([^"]+)"/g;
    const names = [];
    let match;
    
    // 查找所有匹配项
    while ((match = nameRegex.exec(fileContent)) !== null) {
      names.push(match[1]);
    }
    
    return names;
  } catch (error) {
    console.error('提取name时出错:', error.message);
    return [];
  }
}

// 目标文件路径（ceshi。js）
const targetFilePath = path.join(path.dirname(__dirname), 'cypress', 'e2e', 'ceshi.js');

// 执行提取并输出结果
const names = extractNames(targetFilePath);
console.log(`共找到 ${names.length} 个name值:`);
// 每个name单独一行输出
names.forEach(name => console.log(name));