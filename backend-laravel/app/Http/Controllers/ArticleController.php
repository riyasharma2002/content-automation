<?php


namespace App\Http\Controllers;
use App\Models\Article;
use Illuminate\Http\Request;

class ArticleController extends Controller
{
    //
// GET /api/articles
    public function index()
    {
        return Article::all();
    }

    // GET /api/articles/latest
    public function latest()
    {
        return Article::latest()->first();
    }

    // GET /api/articles/{id}
    public function show($id)
    {
        return Article::findOrFail($id);
    }

    // POST /api/articles
    public function store(Request $request)
    {
        return Article::create($request->all());
    }

    // PUT /api/articles/{id}
    public function update(Request $request, $id)
    {
        $article = Article::findOrFail($id);
        $article->update($request->all());
        return $article;
    }

    // DELETE /api/articles/{id}
    public function destroy($id)
    {
        Article::destroy($id);
        return response()->json(['deleted' => true]);
    }
}
