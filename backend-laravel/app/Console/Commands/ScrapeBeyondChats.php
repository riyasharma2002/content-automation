<?php

namespace App\Console\Commands;
use Illuminate\Console\Command;
use GuzzleHttp\Client;
use Symfony\Component\DomCrawler\Crawler;
use App\Models\Article;
class ScrapeBeyondChats extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'scrape:beyond-chats';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Scrape 5 oldest blogs from BeyondChats';

    /**
     * Execute the console command.
     */
    public function handle()
    {
    //     $crawler = new \Symfony\Component\DomCrawler\Crawler('<html></html>');
    // $this->info('DomCrawler works!');
            //  $this->info('Opening blogs page...');

    // $client = new Client();

    // $response = $client->get('https://beyondchats.com/blogs/');
    // $html = $response->getBody()->getContents();

    // $crawler = new Crawler($html);

    // $this->info('Blogs page loaded successfully.');

//         $this->info('Opening blogs page...');

//     $client = new Client();
//     $response = $client->get('https://beyondchats.com/blogs/');
//     $crawler = new Crawler($response->getBody()->getContents());

//     $lastPageUrl = $crawler
//         ->filter('a.page-numbers')
//         ->last()
//         ->attr('href');

//     $this->info('Opening last page...');

//     $response = $client->get($lastPageUrl);
//     $crawler = new Crawler($response->getBody()->getContents());
//  $blogLinks = $crawler->filter('h2 a')->slice(0, 5);
//  $this->info('Found ' . $blogLinks->count() . ' blog links.');
    // $this->info('Last page opened.');
    
$this->info('Starting BeyondChats scraping...');

    $client = new Client();

    // Open main blogs page
    $response = $client->get('https://beyondchats.com/blogs/');
    $crawler = new Crawler($response->getBody()->getContents());

    // Get last page (oldest blogs)
    $lastPageUrl = $crawler
        ->filter('a.page-numbers')
        ->last()
        ->attr('href');

    // Open last page
    $response = $client->get($lastPageUrl);
    $crawler = new Crawler($response->getBody()->getContents());

    // Get 5 oldest blog links
    $blogLinks = $crawler->filter('h2 a')->slice(0, 5);

    $blogLinks->each(function ($node) use ($client) {

        $url = $node->attr('href');

        // Open blog page
        $response = $client->get($url);
        $articleCrawler = new Crawler($response->getBody()->getContents());

        // Extract title
        $title = $articleCrawler->filter('h1')->text();

        // Extract content
        $contentArray = $articleCrawler->filter('p')->each(function ($p) {
            return $p->text();
        });

        $content = implode("\n\n", $contentArray);

        // Save to DB
        Article::create([
            'title' => $title,
            'content' => $content,
            'source_url' => $url,
            'is_updated' => false
        ]);

        $this->info('Saved: ' . $title);
    });

    $this->info('Scraping completed!');

}


}
