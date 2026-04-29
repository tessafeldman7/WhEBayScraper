from flask import Flask, jsonify
from flask_cors import CORS
from flask import request
from flask_cors import CORS, cross_origin

import requests
import json

url = "https://www.ebay.com/sch/i.html?_dcat=183473&_fsrp=1&rt=nc&_from=R40&_nkw=warhammer40k&_sacat=0&Army=Tyranids%7CDeath%2520Guard%7CChaos%2520Space%2520Marines%7CImperial%2520Knights"

payload = {
  "api_key": "ETnUYjAGzN5hAJTcu8lp0dpFIL6f3pUm2ZZZcKEZ5BOQw26t4WxZNjllwbAhX6jX0WBQYtA8Dyv3OZVTfW",
  "url": url,
  "extract_rules": json.dumps({
      "items": {
      "type": "all",
      "selector": "ul.srp-results > li",
      "output": {
          "name": "span.su-styled-text.primary.default",
          "price": "span.s-card__price",
          "link": {"type":"first", "selector": "a", "output":"@href"},
          "image": {"type":"first", "selector": "img.s-card__image", "output": "@src"}
      }
    }
  })
}

app = Flask('ebayscraper')
CORS(app)

@app.route('/results',methods = ['POST', 'GET'])
@cross_origin()
def results():
    if request.method == 'POST':
        data = json.loads(request.data)['factions']
        data = [i for i in data if i != 0]
        delim = '%7C'
        url = "https://www.ebay.com/sch/i.html?_dcat=183473&_fsrp=1&rt=nc&_from=R40&_nkw=warhammer40k&_sacat=0&LH_TitleDesc=0&Army=" + delim.join(data)
        print('url: ' + url)
        payload["url"] = url
        return jsonify(url)
    else:
        response = requests.get("https://api.scrapingfish.com/api/v1/", params=payload)
        return response.content

if __name__ == '__main__':
    app.run(debug=True)